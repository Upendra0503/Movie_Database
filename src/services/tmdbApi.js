const API_KEY = 'fa6c6142e78e47ff617ef80072768750'

export const getMovieDetails = id =>
  `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`

export const getMovieCredits = id =>
  `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`

export const getPopularMoviesURL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`

export const getTopRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`

export const getUpcomingMoviesURL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`

export const getSearchMoviesURL = query =>
  `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}`

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'
