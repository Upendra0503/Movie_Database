import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'
import Loader from '../../components/Loader'
import {getTopRatedMoviesURL} from '../../services/tmdbApi'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(getTopRatedMoviesURL)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results)
        setLoading(false)
      })
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <h1>Top Rated</h1>

      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default TopRated
