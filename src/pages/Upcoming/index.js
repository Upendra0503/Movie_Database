import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'
import Loader from '../../components/Loader'
import {getUpcomingMoviesURL} from '../../services/tmdbApi'

const Upcoming = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(getUpcomingMoviesURL)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results)
        setLoading(false)
      })
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <h1>Upcoming</h1>

      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Upcoming
