import { defineStore } from 'pinia'
import { moviesAPI, categoriesAPI } from '@/utils/api'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    // API movies data
    movies: [],
    isLoading: false,
    error: null,
    lastFetched: null,
    
    // Latest movies data
    latestMoviesData: [],
    latestMoviesLoading: false,
    latestMoviesError: null,
    latestMoviesLastFetched: null,
    
    // Latest category data
    latestTVShows: [],
    latestDrama: [],
    latestAction: [],
    latestHollywood: [],
    latestAnime: [],
    latestCategoriesLoading: false,
    latestCategoriesError: null,
    latestCategoriesLastFetched: null,
    
    // API categories data
    categories: [],
    categoriesLoading: false,
    categoriesError: null,
    categoriesLastFetched: null,
  }),

  getters: {
    // Get all movies combined for search functionality
    allMovies: (state) => {
      return [...state.movies]
    },

    // Get favorite movies
    favoriteMovies: (state) => {
      return state.movies.filter(movie => movie.isFavorite)
    },

    // Get watchlist movies
    watchlistMovies: (state) => {
      return state.movies.filter(movie => movie.isInWatchlist)
    },

    // Get movies by genre
    moviesByGenre: (state) => (genre) => {
      return state.movies.filter(movie => 
        movie.genre.toLowerCase().includes(genre.toLowerCase())
      )
    },

    // Get movies by rating (minimum rating)
    moviesByRating: (state) => (minRating) => {
      return state.movies.filter(movie => movie.rating >= minRating)
    },

    // Get movies by year
    moviesByYear: (state) => (year) => {
      return state.movies.filter(movie => movie.year === year)
    },

    // Get movies by type
    moviesByType: (state) => (type) => {
      return state.movies.filter(movie => movie.type === type)
    },

    // Get unique genres for filtering
    uniqueGenres: (state) => {
      const genres = []
      state.movies.forEach(movie => {
        if (movie.genre) genres.push(movie.genre)
        if (movie.categoryName) genres.push(movie.categoryName)
      })
      return [...new Set(genres)].sort()
    },

    // Get unique years for filtering
    uniqueYears: (state) => {
      const years = state.movies.map(movie => movie.year)
      return [...new Set(years)].sort((a, b) => b - a)
    },

    // Category getters
    allCategories: (state) => {
      return [...state.categories]
    },

    // Get category by ID
    getCategoryById: (state) => (id) => {
      return state.categories.find(category => category.id === id)
    },

    // Get movies by category ID
    moviesByCategoryId: (state) => (categoryId) => {
      return state.movies.filter(movie => movie.categoryId === categoryId)
    },

    // Get movies by category name
    moviesByCategoryName: (state) => (categoryName) => {
      return state.movies.filter(movie => 
        movie.categoryName && movie.categoryName.toLowerCase() === categoryName.toLowerCase()
      )
    },

    // Get latest movies (from API endpoint, properly ordered)
    latestMovies: (state) => (limit = 20) => {
      return state.latestMoviesData.slice(0, limit)
    },

    // Get latest TV shows (from API endpoint with fallback)
    latestTVShowsData: (state) => (limit = 20) => {
      // Use latest endpoint data if available, otherwise fall back to category filtering
      if (state.latestTVShows.length > 0) {
        return state.latestTVShows.slice(0, limit)
      }
      return state.movies
        .filter(movie => 
          movie.categoryName === 'TV Show' || movie.type === 'tv'
        )
        .slice(0, limit)
    },

    // Get latest drama (from API endpoint with fallback)
    latestDramaData: (state) => (limit = 20) => {
      if (state.latestDrama.length > 0) {
        return state.latestDrama.slice(0, limit)
      }
      return state.movies
        .filter(movie => movie.categoryName === 'Drama')
        .slice(0, limit)
    },

    // Get latest action (from API endpoint with fallback)
    latestActionData: (state) => (limit = 20) => {
      if (state.latestAction.length > 0) {
        return state.latestAction.slice(0, limit)
      }
      return state.movies
        .filter(movie => movie.categoryName === 'Actions')
        .slice(0, limit)
    },

    // Get latest Hollywood (from API endpoint with fallback)
    latestHollywoodData: (state) => (limit = 20) => {
      if (state.latestHollywood.length > 0) {
        return state.latestHollywood.slice(0, limit)
      }
      return state.movies
        .filter(movie => movie.categoryName === 'Hollywod')
        .slice(0, limit)
    },

    // Get latest anime (from API endpoint with fallback)
    latestAnimeData: (state) => (limit = 20) => {
      if (state.latestAnime.length > 0) {
        return state.latestAnime.slice(0, limit)
      }
      return state.movies
        .filter(movie => movie.categoryName === 'Anime')
        .slice(0, limit)
    },

    // Get TV shows (fallback to old method)
    tvShows: (state) => (limit = 20) => {
      return state.latestTVShows.length > 0 
        ? state.latestTVShows.slice(0, limit)
        : state.movies
            .filter(item => 
              item.type === 'tv' || 
              (item.categoryName && item.categoryName.toLowerCase().includes('tv'))
            )
            .slice(0, limit)
    },

    // Get drama content
    dramaContent: (state) => (limit = 20) => {
      return state.movies
        .filter(item => 
          item.categoryName === 'Drama' ||
          (item.genre && item.genre.toLowerCase().includes('drama'))
        )
        .slice(0, limit)
    },

    // Get Action movies
    actionMovies: (state) => (limit = 20) => {
      return state.movies
        .filter(item => item.categoryName === 'Actions')
        .slice(0, limit)
    },

    // Get Hollywood movies
    hollywoodMovies: (state) => (limit = 20) => {
      return state.movies
        .filter(item => item.categoryName === 'Hollywod')
        .slice(0, limit)
    },

    // Get anime content
    animeContent: (state) => (limit = 20) => {
      return state.movies
        .filter(item => 
          (item.genre && item.genre.toLowerCase().includes('anim')) ||
          (item.categoryName && item.categoryName.toLowerCase().includes('anime')) ||
          (item.title && (
            item.title.toLowerCase().includes('demon slayer') ||
            item.title.toLowerCase().includes('attack on titan') ||
            item.title.toLowerCase().includes('spirited away') ||
            item.title.toLowerCase().includes('jujutsu kaisen')
          ))
        )
        .slice(0, limit)
    }
  },

  actions: {
    // API Methods
    async fetchMovies(params = {}) {
      this.isLoading = true
      this.error = null
      
      try {
        const response = await moviesAPI.getMovies(params)
        
        // Transform API response to match expected format
        this.movies = response.data.map(movie => ({
          id: movie.id,
          title: movie.title,
          poster: movie.thumbnailUrl || '/moviehub.png', // Use thumbnailUrl from API or fallback
          rating: movie.rating || 0,
          year: movie.releaseYear || new Date().getFullYear(),
          genre: movie.categoryName || 'Unknown', // Use categoryName from API
          duration: movie.duration || 'N/A',
          quality: movie.quality || 'HD',
          type: movie.categoryName === 'TV Show' ? 'tv' : 'movie', // Determine type based on category
          description: movie.description || 'No description available',
          isFavorite: false, // Will be set when user favorites are loaded
          isInWatchlist: false, // Will be set when user watchlist is loaded
          // Additional API fields
          categoryId: movie.categoryId,
          categoryName: movie.categoryName,
          categoryImage: movie.categoryImageUrl,
          thumbnailUrl: movie.thumbnailUrl,
          releaseYear: movie.releaseYear,
          price: movie.price,
          free: movie.free,
          videoUrl: movie.videoUrl // Add the video URL from API
        }))
        
        this.lastFetched = new Date()
        
        // Update movie types based on episodes
        await this.updateMovieTypes()
        
        // Update category movie counts if categories are loaded
        if (this.categories.length > 0) {
          this.updateCategoryMovieCounts()
        }
        
        console.log('Movies fetched successfully:', this.movies.length, 'movies')
      } catch (error) {
        this.error = error.message
        console.error('Failed to fetch movies:', error)
        // Don't throw error to prevent component crashes
      } finally {
        this.isLoading = false
      }
    },

    async fetchLatestMovies() {
      this.latestMoviesLoading = true
      this.latestMoviesError = null
      
      try {
        const response = await moviesAPI.getLatestMovies()
        
        // Transform API response to match expected format
        this.latestMoviesData = response.data.map(movie => ({
          id: movie.id,
          title: movie.title,
          poster: movie.thumbnailUrl || '/moviehub.png',
          rating: movie.rating || 0,
          year: movie.releaseYear || new Date().getFullYear(),
          genre: movie.categoryName || 'Unknown',
          duration: movie.duration || 'N/A',
          quality: movie.quality || 'HD',
          type: movie.categoryName === 'TV Show' ? 'tv' : 'movie',
          description: movie.description || 'No description available',
          isFavorite: false,
          isInWatchlist: false,
          // Additional API fields
          categoryId: movie.categoryId,
          categoryName: movie.categoryName,
          thumbnailUrl: movie.thumbnailUrl,
          releaseYear: movie.releaseYear,
          price: movie.price,
          free: movie.free,
          videoUrl: movie.videoUrl // Add the video URL from API
        }))
        
        this.latestMoviesLastFetched = new Date()
        console.log('Latest movies fetched successfully:', this.latestMoviesData.length, 'movies')
      } catch (error) {
        this.latestMoviesError = error.message
        console.error('Failed to fetch latest movies:', error)
      } finally {
        this.latestMoviesLoading = false
      }
    },

    async fetchLatestCategories() {
      this.latestCategoriesLoading = true
      this.latestCategoriesError = null
      
      try {
        // Define category mappings
        const categories = [
          { name: 'tvshow', stateKey: 'latestTVShows' },
          { name: 'drama', stateKey: 'latestDrama' },
          { name: 'action', stateKey: 'latestAction' },
          { name: 'hollywood', stateKey: 'latestHollywood' },
          { name: 'anime', stateKey: 'latestAnime' }
        ]

        // Fetch all categories using the dynamic endpoint
        const results = await Promise.allSettled(
          categories.map(category => 
            moviesAPI.getLatestByCategory(category.name).catch(() => ({ data: [] }))
          )
        )

        // Transform function for consistent data format
        const transformMovies = (response) => {
  if (!response.data || !Array.isArray(response.data)) return []
  return response.data.map(movie => ({
    id: movie.id,
    title: movie.title,
    poster: movie.thumbnailUrl || '/moviehub.png',
    rating: movie.rating || 0,
    year: movie.releaseYear || new Date().getFullYear(),
    genre: movie.categoryName || 'Unknown',
    duration: movie.duration || 'N/A',
    quality: movie.quality || 'HD',
    type: movie.categoryName === 'TV Show' ? 'tv' : 'movie',
    description: movie.description || 'No description available',
    isFavorite: false,
    isInWatchlist: false,
    categoryId: movie.categoryId,
    categoryName: movie.categoryName,
    categoryImage: movie.categoryImageUrl, // ✅ Added here
    thumbnailUrl: movie.thumbnailUrl,
    releaseYear: movie.releaseYear,
    price: movie.price,
    free: movie.free,
    videoUrl: movie.videoUrl
  }))
}


        // Process results and assign to state
        results.forEach((result, index) => {
          const category = categories[index]
          const response = result.status === 'fulfilled' ? result.value : { data: [] }
          this[category.stateKey] = transformMovies(response)
        })
        
        this.latestCategoriesLastFetched = new Date()
        console.log('Latest categories fetch attempted:', {
          tvShows: this.latestTVShows.length,
          drama: this.latestDrama.length,
          action: this.latestAction.length,
          hollywood: this.latestHollywood.length,
          anime: this.latestAnime.length
        })
        
        // If no category data was fetched, log that we'll use fallback
        const totalFetched = this.latestTVShows.length + this.latestDrama.length + 
                            this.latestAction.length + this.latestHollywood.length + 
                            this.latestAnime.length
        if (totalFetched === 0) {
          console.log('No category-specific data fetched, will use fallback filtering from main movies')
        }
        
      } catch (error) {
        this.latestCategoriesError = error.message
        console.error('Failed to fetch latest categories:', error)
        console.log('Will use fallback category filtering from main movies')
      } finally {
        this.latestCategoriesLoading = false
      }
    },

    async toggleFavoriteAPI(movieId) {
      try {
        const movie = this.findMovieById(movieId)
        if (!movie) return

        if (movie.isFavorite) {
          await moviesAPI.removeFromFavorites(movieId)
          movie.isFavorite = false
        } else {
          await moviesAPI.addToFavorites(movieId)
          movie.isFavorite = true
        }
      } catch (error) {
        console.error('Failed to toggle favorite:', error)
        // Revert the state change on error
        const movie = this.findMovieById(movieId)
        if (movie) {
          movie.isFavorite = !movie.isFavorite
        }
      }
    },

    async toggleWatchlistAPI(movieId) {
      try {
        const movie = this.findMovieById(movieId)
        if (!movie) return

        if (movie.isInWatchlist) {
          await moviesAPI.removeFromWatchlist(movieId)
          movie.isInWatchlist = false
        } else {
          await moviesAPI.addToWatchlist(movieId)
          movie.isInWatchlist = true
        }
      } catch (error) {
        console.error('Failed to toggle watchlist:', error)
        // Revert the state change on error
        const movie = this.findMovieById(movieId)
        if (movie) {
          movie.isInWatchlist = !movie.isInWatchlist
        }
      }
    },

    async loadUserFavorites() {
      try {
        const favorites = await moviesAPI.getFavorites()
        const favoriteIds = new Set(favorites.data.map(fav => fav.id))
        
        // Update movie favorite status
        this.movies.forEach(movie => {
          movie.isFavorite = favoriteIds.has(movie.id)
        })
      } catch (error) {
        console.error('Failed to load user favorites:', error)
      }
    },

    async loadUserWatchlist() {
      try {
        const watchlist = await moviesAPI.getWatchlist()
        const watchlistIds = new Set(watchlist.data.map(item => item.id))
        
        // Update movie watchlist status
        this.movies.forEach(movie => {
          movie.isInWatchlist = watchlistIds.has(movie.id)
        })
      } catch (error) {
        console.error('Failed to load user watchlist:', error)
      }
    },

    // Toggle favorite status (local fallback)
    toggleFavorite(movieId) {
      const movie = this.findMovieById(movieId)
      if (movie) {
        movie.isFavorite = !movie.isFavorite
      }
    },

    // Toggle watchlist status (local fallback)
    toggleWatchlist(movieId) {
      const movie = this.findMovieById(movieId)
      if (movie) {
        movie.isInWatchlist = !movie.isInWatchlist
      }
    },

    // Find movie by ID
    findMovieById(movieId) {
      return this.movies.find(movie => movie.id === movieId)
    },

    // Search movies by query
    searchMovies(query) {
      if (!query) return []
      
      const searchTerm = query.toLowerCase()
      return this.movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.description.toLowerCase().includes(searchTerm) ||
        movie.genre.toLowerCase().includes(searchTerm) ||
        (movie.categoryName && movie.categoryName.toLowerCase().includes(searchTerm))
      )
    },

    // Filter movies by multiple criteria
    filterMovies(filters = {}) {
      let movies = [...this.movies]
      
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        movies = movies.filter(movie =>
          movie.title.toLowerCase().includes(searchTerm) ||
          movie.description.toLowerCase().includes(searchTerm) ||
          movie.genre.toLowerCase().includes(searchTerm) ||
          (movie.categoryName && movie.categoryName.toLowerCase().includes(searchTerm))
        )
      }

      if (filters.genre) {
        movies = movies.filter(movie => 
          movie.genre.toLowerCase().includes(filters.genre.toLowerCase()) ||
          (movie.categoryName && movie.categoryName.toLowerCase().includes(filters.genre.toLowerCase()))
        )
      }

      if (filters.year) {
        movies = movies.filter(movie => movie.year.toString() === filters.year)
      }

      if (filters.minRating) {
        movies = movies.filter(movie => movie.rating >= parseFloat(filters.minRating))
      }

      if (filters.type) {
        movies = movies.filter(movie => movie.type === filters.type)
      }

      // Sorting
      if (filters.sortBy === 'rating') {
        movies.sort((a, b) => b.rating - a.rating)
      } else if (filters.sortBy === 'year') {
        movies.sort((a, b) => b.year - a.year)
      } else if (filters.sortBy === 'title') {
        movies.sort((a, b) => a.title.localeCompare(b.title))
      } else if (filters.sortBy === 'popularity') {
        // Sort by a combination of rating and recency
        movies.sort((a, b) => (b.rating * 0.7 + (b.year - 2000) * 0.3) - (a.rating * 0.7 + (a.year - 2000) * 0.3))
      }

      return movies
    },

    // Categories API Methods
    async fetchCategories() {
      this.categoriesLoading = true
      this.categoriesError = null
      
      try {
        const response = await categoriesAPI.getCategories()
        
        // Transform API response to match expected format
        this.categories = response.data.map(category => ({
          id: category.id,
          name: category.name,
          // Add default values for UI compatibility
          image: category.imageUrl, // Default image
          movieCount: 0, // Will be calculated from movies
          isTrending: false,
          isNew: false,
          description: `Explore ${category.name} movies and shows`
        }))
        
        // Update movie counts for each category
        this.updateCategoryMovieCounts()
        
        this.categoriesLastFetched = new Date()
        console.log('Categories fetched successfully:', this.categories.length, 'categories')
      } catch (error) {
        this.categoriesError = error.message
        console.error('Failed to fetch categories:', error)
        // Don't throw error to prevent component crashes
      } finally {
        this.categoriesLoading = false
      }
    },

    // Update movie counts for categories based on current movies
    updateCategoryMovieCounts() {
      this.categories.forEach(category => {
        category.movieCount = this.movies.filter(movie => 
          movie.categoryId === category.id
        ).length
      })
    },

    // Update movie types based on episodes
    async updateMovieTypes() {
      try {
        console.log('Updating movie types based on episodes...')
        const episodesResponse = await moviesAPI.getEpisodes()
        const allEpisodes = episodesResponse.data || episodesResponse
        
        if (!Array.isArray(allEpisodes)) {
          console.warn('Episodes data is not an array:', allEpisodes)
          return
        }
        
        // Get unique movie IDs that have episodes
        const movieIdsWithEpisodes = new Set(allEpisodes.map(episode => episode.movieId))
        console.log('Movies with episodes:', [...movieIdsWithEpisodes])
        
        // Update movie types
        this.movies.forEach(movie => {
          if (movieIdsWithEpisodes.has(movie.id)) {
            movie.type = 'tv'
            console.log(`Updated movie ${movie.id} (${movie.title}) to TV show`)
          }
        })
        
        console.log('Movie types updated successfully')
      } catch (error) {
        console.error('Failed to update movie types:', error)
        // Don't throw error to prevent component crashes
      }
    },

    // Find category by ID
    findCategoryById(categoryId) {
      return this.categories.find(category => category.id === categoryId)
    },

    // Search categories by query
    searchCategories(query) {
      if (!query) return []
      
      const searchTerm = query.toLowerCase()
      return this.categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm) ||
        (category.description && category.description.toLowerCase().includes(searchTerm))
      )
    }
  }
})
