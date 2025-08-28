import { defineStore } from 'pinia'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    // Featured movies data
    featuredMovies: [
      {
        id: 1,
        title: "Dune: Part Two",
        poster: "/moviehub.png",
        rating: 8.5,
        year: 2024,
        genre: "Sci-Fi",
        duration: "165 min",
        quality: "4K",
        type: "movie",
        description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 2,
        title: "Oppenheimer",
        poster: "/moviehub.png",
        rating: 8.3,
        year: 2023,
        genre: "Drama",
        duration: "180 min",
        quality: "HD",
        type: "movie",
        description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 3,
        title: "Spider-Man: No Way Home",
        poster: "/moviehub.png",
        rating: 8.2,
        year: 2021,
        genre: "Action",
        duration: "148 min",
        quality: "4K",
        type: "movie",
        description: "Spider-Man's identity is revealed, bringing his superhero duties into conflict with his normal life.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 4,
        title: "The Batman",
        poster: "/moviehub.png",
        rating: 7.8,
        year: 2022,
        genre: "Action",
        duration: "176 min",
        quality: "HD",
        type: "movie",
        description: "Batman ventures into Gotham City's underworld when a sadistic killer leaves behind a trail of cryptic clues.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 5,
        title: "Top Gun: Maverick",
        poster: "/moviehub.png",
        rating: 8.3,
        year: 2022,
        genre: "Action",
        duration: "130 min",
        quality: "4K",
        type: "movie",
        description: "After thirty years, Maverick is still pushing the envelope as a top naval aviator.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 6,
        title: "Avatar: The Way of Water",
        poster: "/moviehub.png",
        rating: 7.6,
        year: 2022,
        genre: "Sci-Fi",
        duration: "192 min",
        quality: "4K",
        type: "movie",
        description: "Jake Sully and Ney'tiri have formed a family and are doing everything to stay together.",
        isFavorite: false,
        isInWatchlist: false
      }
    ],

    // Free Watch movies data
    freeWatchMovies: [
      {
        id: 101,
        title: "The Public Domain Movie",
        poster: "/moviehub.png",
        rating: 7.2,
        year: 2020,
        genre: "Drama",
        duration: "95 min",
        quality: "HD",
        type: "movie",
        description: "A captivating drama available to watch for free.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 102,
        title: "Classic Adventure",
        poster: "/moviehub.png",
        rating: 7.8,
        year: 2021,
        genre: "Adventure",
        duration: "110 min",
        quality: "HD",
        type: "movie",
        description: "An exciting adventure film from the public domain.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 103,
        title: "Mystery Thriller",
        poster: "/moviehub.png",
        rating: 7.5,
        year: 2019,
        genre: "Thriller",
        duration: "98 min",
        quality: "HD",
        type: "movie",
        description: "A gripping mystery that will keep you on the edge of your seat.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 104,
        title: "Romance Story",
        poster: "/moviehub.png",
        rating: 7.9,
        year: 2022,
        genre: "Romance",
        duration: "105 min",
        quality: "HD",
        type: "movie",
        description: "A heartwarming romance available for free viewing.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 105,
        title: "Comedy Special",
        poster: "/moviehub.png",
        rating: 8.1,
        year: 2023,
        genre: "Comedy",
        duration: "88 min",
        quality: "HD",
        type: "movie",
        description: "Laugh out loud with this hilarious comedy film.",
        isFavorite: true,
        isInWatchlist: true
      }
    ],

    // Top Picks movies data
    topPicksMovies: [
      {
        id: 201,
        title: "The Godfather",
        poster: "/moviehub.png",
        rating: 9.2,
        year: 1972,
        genre: "Crime",
        duration: "175 min",
        quality: "4K",
        type: "movie",
        description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 202,
        title: "The Dark Knight",
        poster: "/moviehub.png",
        rating: 9.0,
        year: 2008,
        genre: "Action",
        duration: "152 min",
        quality: "4K",
        type: "movie",
        description: "Batman must accept one of the greatest psychological and physical tests.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 203,
        title: "Pulp Fiction",
        poster: "/moviehub.png",
        rating: 8.9,
        year: 1994,
        genre: "Crime",
        duration: "154 min",
        quality: "HD",
        type: "movie",
        description: "The lives of two mob hitmen, a boxer, and others intertwine in Los Angeles.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 204,
        title: "Schindler's List",
        poster: "/moviehub.png",
        rating: 8.9,
        year: 1993,
        genre: "Drama",
        duration: "195 min",
        quality: "HD",
        type: "movie",
        description: "The true story of how businessman Oskar Schindler saved over a thousand lives.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 205,
        title: "Inception",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 2010,
        genre: "Sci-Fi",
        duration: "148 min",
        quality: "4K",
        type: "movie",
        description: "A thief enters the dreams of others to steal secrets from their subconscious.",
        isFavorite: true,
        isInWatchlist: true
      }
    ],

    // IMDb Top 10 movies data
    imdbTop10Movies: [
      {
        id: 301,
        title: "The Shawshank Redemption",
        poster: "/moviehub.png",
        rating: 9.3,
        year: 1994,
        genre: "Drama",
        duration: "142 min",
        quality: "4K",
        type: "movie",
        description: "Two imprisoned men bond over years, finding solace and redemption through acts of decency.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 302,
        title: "The Lord of the Rings",
        poster: "/moviehub.png",
        rating: 9.0,
        year: 2003,
        genre: "Fantasy",
        duration: "201 min",
        quality: "4K",
        type: "movie",
        description: "Gandalf and Aragorn lead the World of Men against Sauron's army.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 303,
        title: "Forrest Gump",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 1994,
        genre: "Drama",
        duration: "142 min",
        quality: "HD",
        type: "movie",
        description: "The presidencies of Kennedy and Johnson through the eyes of an Alabama man.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 304,
        title: "Fight Club",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 1999,
        genre: "Drama",
        duration: "139 min",
        quality: "HD",
        type: "movie",
        description: "An insomniac office worker forms an underground fight club.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 305,
        title: "Goodfellas",
        poster: "/moviehub.png",
        rating: 8.7,
        year: 1990,
        genre: "Crime",
        duration: "146 min",
        quality: "4K",
        type: "movie",
        description: "The story of Henry Hill and his life in the mob.",
        isFavorite: true,
        isInWatchlist: false
      }
    ],

    // TV Shows data
    tvShows: [
      {
        id: 401,
        title: "Breaking Bad",
        poster: "/moviehub.png",
        rating: 9.5,
        year: 2008,
        genre: "Crime Drama",
        duration: "47 min/ep",
        episodes: "62",
        quality: "HD",
        type: "tv",
        description: "A high school chemistry teacher turned methamphetamine manufacturer.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 402,
        title: "Game of Thrones",
        poster: "/moviehub.png",
        rating: 9.3,
        year: 2011,
        genre: "Fantasy",
        duration: "57 min/ep",
        episodes: "73",
        quality: "4K",
        type: "tv",
        description: "Nine noble families wage war against each other to gain control over the Iron Throne.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 403,
        title: "Stranger Things",
        poster: "/moviehub.png",
        rating: 8.7,
        year: 2016,
        genre: "Sci-Fi Horror",
        duration: "51 min/ep",
        episodes: "42",
        quality: "4K",
        type: "tv",
        description: "When a young boy disappears, a small town uncovers a mystery involving supernatural forces.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 404,
        title: "The Crown",
        poster: "/moviehub.png",
        rating: 8.6,
        year: 2016,
        genre: "Historical Drama",
        duration: "58 min/ep",
        episodes: "60",
        quality: "HD",
        type: "tv",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 405,
        title: "The Mandalorian",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 2019,
        genre: "Sci-Fi Adventure",
        duration: "40 min/ep",
        episodes: "24",
        quality: "4K",
        type: "tv",
        description: "A lone bounty hunter makes his way through the outer reaches of the galaxy.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 406,
        title: "Wednesday",
        poster: "/moviehub.png",
        rating: 8.1,
        year: 2022,
        genre: "Comedy Horror",
        duration: "50 min/ep",
        episodes: "8",
        quality: "HD",
        type: "tv",
        description: "Wednesday Addams navigates her years as a student at Nevermore Academy.",
        isFavorite: false,
        isInWatchlist: false
      }
    ],

    // Latest Update Drama data
    latestDramas: [
      {
        id: 501,
        title: "Business Proposal",
        poster: "/moviehub.png",
        rating: 8.5,
        year: 2024,
        genre: "Romance Comedy",
        duration: "70 min/ep",
        episodes: "16",
        quality: "4K",
        type: "tv",
        description: "A romantic comedy about a fake relationship that turns into something real.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 502,
        title: "Hospital Playlist",
        poster: "/moviehub.png",
        rating: 9.1,
        year: 2024,
        genre: "Medical Drama",
        duration: "85 min/ep",
        episodes: "24",
        quality: "HD",
        type: "tv",
        description: "Five doctors who have been friends since medical school navigate their careers and personal lives.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 503,
        title: "Twenty-Five Twenty-One",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 2024,
        genre: "Youth Drama",
        duration: "75 min/ep",
        episodes: "16",
        quality: "4K",
        type: "tv",
        description: "A coming-of-age story about friendship and dreams in the late 1990s.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 504,
        title: "Our Blues",
        poster: "/moviehub.png",
        rating: 8.3,
        year: 2024,
        genre: "Life Drama",
        duration: "80 min/ep",
        episodes: "20",
        quality: "HD",
        type: "tv",
        description: "Interconnected stories of people living on Jeju Island.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 505,
        title: "Extraordinary Attorney Woo",
        poster: "/moviehub.png",
        rating: 9.0,
        year: 2024,
        genre: "Legal Drama",
        duration: "65 min/ep",
        episodes: "16",
        quality: "4K",
        type: "tv",
        description: "A young attorney with autism spectrum disorder joins a major law firm.",
        isFavorite: true,
        isInWatchlist: false
      }
    ],

    // Hollywood movies data
    hollywoodMovies: [
      {
        id: 601,
        title: "Fast X",
        poster: "/moviehub.png",
        rating: 7.8,
        year: 2024,
        genre: "Action",
        duration: "142 min",
        quality: "4K",
        type: "movie",
        description: "Dom Toretto and his family face their most lethal adversary yet.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 602,
        title: "John Wick: Chapter 4",
        poster: "/moviehub.png",
        rating: 8.7,
        year: 2024,
        genre: "Action Thriller",
        duration: "169 min",
        quality: "4K",
        type: "movie",
        description: "John Wick uncovers a path to defeating The High Table.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 603,
        title: "Barbie",
        poster: "/moviehub.png",
        rating: 8.2,
        year: 2024,
        genre: "Comedy Fantasy",
        duration: "114 min",
        quality: "HD",
        type: "movie",
        description: "Barbie and Ken live in the colorful and seemingly perfect world of Barbie Land.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 604,
        title: "Scream VI",
        poster: "/moviehub.png",
        rating: 7.5,
        year: 2024,
        genre: "Horror",
        duration: "123 min",
        quality: "HD",
        type: "movie",
        description: "The survivors of the Ghostface killings leave Woodsboro behind.",
        isFavorite: false,
        isInWatchlist: false
      },
      {
        id: 605,
        title: "Indiana Jones 5",
        poster: "/moviehub.png",
        rating: 7.9,
        year: 2024,
        genre: "Adventure",
        duration: "154 min",
        quality: "4K",
        type: "movie",
        description: "Indiana Jones embarks on one final adventure.",
        isFavorite: true,
        isInWatchlist: true
      }
    ],

    // Anime movies/series data
    animeMovies: [
      {
        id: 701,
        title: "Demon Slayer",
        poster: "/moviehub.png",
        rating: 9.2,
        year: 2024,
        genre: "Action Supernatural",
        duration: "24 min/ep",
        episodes: "44",
        quality: "4K",
        type: "tv",
        description: "A young boy becomes a demon slayer to save his sister.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 702,
        title: "Attack on Titan",
        poster: "/moviehub.png",
        rating: 9.4,
        year: 2024,
        genre: "Action Drama",
        duration: "24 min/ep",
        episodes: "87",
        quality: "HD",
        type: "tv",
        description: "Humanity fights for survival against giant humanoid Titans.",
        isFavorite: true,
        isInWatchlist: true
      },
      {
        id: 703,
        title: "Your Name",
        poster: "/moviehub.png",
        rating: 8.8,
        year: 2024,
        genre: "Romance Fantasy",
        duration: "106 min",
        quality: "4K",
        type: "movie",
        description: "Two teenagers share a profound, magical connection.",
        isFavorite: false,
        isInWatchlist: true
      },
      {
        id: 704,
        title: "Spirited Away",
        poster: "/moviehub.png",
        rating: 9.0,
        year: 2024,
        genre: "Family Fantasy",
        duration: "125 min",
        quality: "HD",
        type: "movie",
        description: "A girl enters a world ruled by gods and witches.",
        isFavorite: true,
        isInWatchlist: false
      },
      {
        id: 705,
        title: "Jujutsu Kaisen",
        poster: "/moviehub.png",
        rating: 8.9,
        year: 2024,
        genre: "Action Supernatural",
        duration: "24 min/ep",
        episodes: "24",
        quality: "4K",
        type: "tv",
        description: "Students battle cursed spirits in a secret world of sorcery.",
        isFavorite: false,
        isInWatchlist: true
      }
    ],

    // Additional sample movies for pagination
    additionalMovies: [
      ...Array.from({ length: 20 }, (_, i) => ({
        id: 1000 + i,
        title: `Sample Movie ${i + 1}`,
        poster: "/moviehub.png",
        rating: Math.round((Math.random() * 4 + 6) * 10) / 10,
        year: 2020 + Math.floor(Math.random() * 5),
        genre: ['Action', 'Comedy', 'Drama', 'Horror', 'Romance'][Math.floor(Math.random() * 5)],
        duration: `${90 + Math.floor(Math.random() * 60)} min`,
        quality: ['HD', '4K'][Math.floor(Math.random() * 2)],
        type: Math.random() > 0.3 ? 'movie' : 'tv',
        description: `A compelling ${['action', 'comedy', 'drama', 'horror', 'romance'][Math.floor(Math.random() * 5)]} film that will keep you entertained.`,
        isFavorite: Math.random() > 0.8,
        isInWatchlist: Math.random() > 0.7
      }))
    ]
  }),

  getters: {
    // Get all movies combined for search functionality
    allMovies: (state) => {
      return [
        ...state.featuredMovies,
        ...state.freeWatchMovies,
        ...state.topPicksMovies,
        ...state.imdbTop10Movies,
        ...state.tvShows,
        ...state.latestDramas,
        ...state.hollywoodMovies,
        ...state.animeMovies,
        ...state.additionalMovies
      ]
    },

    // Get favorite movies
    favoriteMovies: (state) => {
      return state.allMovies.filter(movie => movie.isFavorite)
    },

    // Get watchlist movies
    watchlistMovies: (state) => {
      return state.allMovies.filter(movie => movie.isInWatchlist)
    },

    // Get movies by genre
    moviesByGenre: (state) => (genre) => {
      return state.allMovies.filter(movie => 
        movie.genre.toLowerCase().includes(genre.toLowerCase())
      )
    },

    // Get movies by rating (minimum rating)
    moviesByRating: (state) => (minRating) => {
      return state.allMovies.filter(movie => movie.rating >= minRating)
    },

    // Get movies by year
    moviesByYear: (state) => (year) => {
      return state.allMovies.filter(movie => movie.year === year)
    },

    // Get movies by type
    moviesByType: (state) => (type) => {
      return state.allMovies.filter(movie => movie.type === type)
    },

    // Get unique genres for filtering
    uniqueGenres: (state) => {
      const genres = state.allMovies.map(movie => movie.genre)
      return [...new Set(genres)].sort()
    },

    // Get unique years for filtering
    uniqueYears: (state) => {
      const years = state.allMovies.map(movie => movie.year)
      return [...new Set(years)].sort((a, b) => b - a)
    }
  },

  actions: {
    // Toggle favorite status
    toggleFavorite(movieId) {
      const movie = this.findMovieById(movieId)
      if (movie) {
        movie.isFavorite = !movie.isFavorite
      }
    },

    // Toggle watchlist status
    toggleWatchlist(movieId) {
      const movie = this.findMovieById(movieId)
      if (movie) {
        movie.isInWatchlist = !movie.isInWatchlist
      }
    },

    // Find movie by ID across all categories
    findMovieById(movieId) {
      return this.allMovies.find(movie => movie.id === movieId)
    },

    // Search movies by query
    searchMovies(query) {
      if (!query) return []
      
      const searchTerm = query.toLowerCase()
      return this.allMovies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.description.toLowerCase().includes(searchTerm) ||
        movie.genre.toLowerCase().includes(searchTerm)
      )
    },

    // Filter movies by multiple criteria
    filterMovies(filters = {}) {
      let movies = [...this.allMovies]
      
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        movies = movies.filter(movie =>
          movie.title.toLowerCase().includes(searchTerm) ||
          movie.description.toLowerCase().includes(searchTerm) ||
          movie.genre.toLowerCase().includes(searchTerm)
        )
      }

      if (filters.genre) {
        movies = movies.filter(movie => movie.genre === filters.genre)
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

    // Add a new movie to a specific category
    addMovie(movie, category = 'featuredMovies') {
      if (this[category]) {
        // Generate unique ID
        const maxId = Math.max(...this.allMovies.map(m => m.id), 0)
        movie.id = maxId + 1
        
        this[category].push(movie)
      }
    },

    // Remove movie by ID
    removeMovie(movieId) {
      const categories = [
        'featuredMovies', 'freeWatchMovies', 'topPicksMovies', 
        'imdbTop10Movies', 'tvShows', 'latestDramas', 
        'hollywoodMovies', 'animeMovies', 'additionalMovies'
      ]
      
      categories.forEach(category => {
        const index = this[category].findIndex(movie => movie.id === movieId)
        if (index !== -1) {
          this[category].splice(index, 1)
        }
      })
    },

    // Update movie data
    updateMovie(movieId, updatedData) {
      const movie = this.findMovieById(movieId)
      if (movie) {
        Object.assign(movie, updatedData)
      }
    }
  }
})
